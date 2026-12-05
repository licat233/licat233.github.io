import type { APIRoute } from 'astro';
import { localePaths } from '../../../lib/locale-routes';
import { localizedPath, origin, type Lang } from '../../../lib/site';
export const getStaticPaths=localePaths;
export const GET:APIRoute=({props})=>{
 const lang=props.lang as Lang;
 const url=(...parts:string[])=>origin+localizedPath(lang,...parts).replace(/\/$/,'');
 const xml='<?xml version="1.0" encoding="UTF-8"?><opml version="2.0"><head><title>Licat</title></head><body><outline text="Licat Updates" type="rss" xmlUrl="'+url('updates','rss.xml')+'" htmlUrl="'+origin+localizedPath(lang,'updates')+'"/><outline text="Licat Blog" type="rss" xmlUrl="'+url('rss.xml')+'" htmlUrl="'+origin+localizedPath(lang,'blog')+'"/></body></opml>';
 return new Response(xml,{headers:{'Content-Type':'text/x-opml; charset=utf-8','Content-Disposition':'attachment; filename="licat-subscriptions.opml"'}});
};
