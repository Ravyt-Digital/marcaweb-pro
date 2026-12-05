import type {MetadataRoute} from 'next';
import {SITE_URL} from '@/lib/site';
import {articles} from '@/lib/site-articles';
export default function sitemap():MetadataRoute.Sitemap{return ['/', '/site-profissional','/indique','/blog',...articles.map(a=>a.path)].map(path=>({url:SITE_URL+path}));}
