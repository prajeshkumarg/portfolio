import { makeRouteHandler } from '@keystatic/next/route-handler';
import config, { keystaticStorage } from '@/keystatic.config';

/* Keystatic's API. Like the editor page, it is off in production while storage is local. */
const handlers = makeRouteHandler({ config });
const off = process.env.NODE_ENV === 'production' && keystaticStorage.kind === 'local';
const notFound = () => new Response('Not found', { status: 404 });

export const GET = off ? notFound : handlers.GET;
export const POST = off ? notFound : handlers.POST;
