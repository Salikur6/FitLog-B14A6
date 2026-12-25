
export const LlibraryData = async()=>{
    const res = await fetch('https://api.abcz.workers.dev/api/fitlog');
    return res.json();
}
