import {tracks} from '/api/codelabs/catalog';
export {tracks};
export const bySlug=new Map(tracks.map(track=>[track.slug,track]));
export * from './track-tools.mjs';
