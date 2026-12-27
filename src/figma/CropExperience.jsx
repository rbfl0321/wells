import React,{createContext,useContext,useMemo} from 'react';
const cropKeys={'상추':'lettuce','루콜라':'arugula','루꼴라':'arugula','청경채':'bokchoy','적소렐':'redsorrel','케일':'kale'};
const labels={seedling:'모종',growing:'성장 중',mature:'수확 준비',harvest:'수확 완료'};
const stages=Object.keys(labels);
const CropContext=createContext({crop:'상추',cropKey:'lettuce',particle:'상추를'});
function cropData(crop){const safe=cropKeys[crop]?crop:'상추';return {crop:safe,cropKey:cropKeys[safe],particle:safe+(['적소렐','케일'].includes(safe)?'을':'를')}}
export const useCrop=()=>useContext(CropContext);
const assetUrl=(key,stage)=>import.meta.env.BASE_URL+'crop-stages/'+key+'-'+stage+'.webp';
const preloaded=new Map();
export function preloadCrop(crop){const {cropKey}=cropData(crop);for(const stage of stages){const src=assetUrl(cropKey,stage);if(!preloaded.has(src)){const im=new Image();im.src=src;preloaded.set(src,im)}}}
export function CropProvider({crop,children}){const value=useMemo(()=>cropData(crop),[crop]);return <CropContext.Provider value={value}>{children}</CropContext.Provider>}
export function CropArtwork({stage,...props}){const {crop,cropKey}=useCrop();return <img {...props} alt={crop+' '+labels[stage]} src={assetUrl(cropKey,stage)} decoding="async" fetchPriority="high"/>}
