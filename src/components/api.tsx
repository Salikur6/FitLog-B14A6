import { libraryDataTypes } from "./apiTypes";

export const LlibraryData = async(): Promise<libraryDataTypes[]>=>{
    const res = await fetch('https://api.abcz.workers.dev/api/fitlog');
    return res.json();
}


export const LibraryDetailsData = async({id}:{id:number}): Promise<libraryDataTypes>=>{
const res = await fetch(`https://api.api-store.workers.dev/api/fitlog/${id}`);
return res.json();
}