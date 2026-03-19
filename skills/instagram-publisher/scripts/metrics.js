#!/usr/bin/env node
// Instagram Insights Fetcher (Agente Marcos Métrica)
// Usage: node --env-file=.env metrics.js

import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const IG_BASE = 'https://graph.facebook.com/v21.0';

async function fetchMedia(userId, accessToken, limit = 5) {
  const params = new URLSearchParams({
    fields: 'id,caption,media_type,like_count,comments_count,timestamp,permalink',
    limit: limit.toString(),
    access_token: accessToken,
  });
  const res = await fetch(`${IG_BASE}/${userId}/media?${params}`);
  if (!res.ok) throw new Error(`Media fetch failed [${res.status}]: ${await res.text()}`);
  return (await res.json()).data;
}

async function fetchInsights(mediaId, mediaType, accessToken) {
  // Define valid metrics based on media type to avoid OAuth exceptions
  let metrics = 'saved,shares';
  if (mediaType === 'CAROUSEL_ALBUM') {
    metrics = 'carousel_album_impressions,carousel_album_reach,saved';
  } else if (mediaType === 'IMAGE' || mediaType === 'VIDEO') {
    metrics = 'impressions,reach,saved,shares';
  }

  const params = new URLSearchParams({
    metric: metrics,
    access_token: accessToken,
  });

  try {
    const res = await fetch(`${IG_BASE}/${mediaId}/insights?${params}`);
    if (!res.ok) {
       // Graceful degradation se a métrica não for suportada
       return null;
    }
    const json = await res.json();
    return json.data;
  } catch(e) {
    return null;
  }
}

async function main() {
  const { INSTAGRAM_ACCESS_TOKEN, INSTAGRAM_USER_ID } = process.env;
  if (!INSTAGRAM_ACCESS_TOKEN) throw new Error('INSTAGRAM_ACCESS_TOKEN is not set in environment');
  if (!INSTAGRAM_USER_ID) throw new Error('INSTAGRAM_USER_ID is not set in environment');

  console.log(`📊 Puxando os últimos 30 posts no Instagram via Graph API (Auditoria Histórica)...`);
  const mediaList = await fetchMedia(INSTAGRAM_USER_ID, INSTAGRAM_ACCESS_TOKEN, 30);
  
  const report = [];

  for (const media of mediaList) {
    console.log(`🔎 Extraindo Insights do Post ID: ${media.id}`);
    const insights = await fetchInsights(media.id, media.media_type, INSTAGRAM_ACCESS_TOKEN);
    
    // Parse the insights array into a simpler key-value object
    const parsedInsights = {};
    if (insights) {
      for (const item of insights) {
        parsedInsights[item.name] = item.values[0].value;
      }
    }

    report.push({
      id: media.id,
      caption: media.caption ? media.caption.substring(0, 60).replace(/\n/g, ' ') + '...' : '',
      media_type: media.media_type,
      likes: media.like_count,
      comments: media.comments_count,
      permalink: media.permalink,
      timestamp: media.timestamp,
      insights: parsedInsights
    });
  }

  // Save report to output directory so Marcos Metrica or users can read it
  const outputPath = resolve('c:/Users/Renan/Desktop/clone/Instagram/squads/rjprojetos/output/latest_metrics.json');
  writeFileSync(outputPath, JSON.stringify(report, null, 2));

  console.log(`\n✅ Relatório de Métricas Salvo com Sucesso!`);
  console.log(`   Local: ${outputPath}`);
  console.log(`\n📊 O Agente Marcos Métrica já pode ser acionado para ler este arquivo e diagnosticar a conta!`);
}

const isMain = process.argv[1] === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch(err => {
    console.error(`\n❌ Erro de Extração: ${err.message}`);
    process.exit(1);
  });
}
