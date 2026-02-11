import {writeFile, readFile} from "fs/promises";
import { resolve} from "path"

// const filePath=join(process.cwd(), 'users.json');  //// fayil yolini korsatishni birinchi yusuli
const filePath=resolve("users.json")
console.log(filePath);

const write=async (data)=>{
    try {
        await writeFile(filePath, JSON.stringify(data, null, 2));
    } catch (error) {
        console.log('Error on write to file', error.message);
    }
}

const read=async ()=>{
    try {
        const data=await readFile(filePath, 'utf8');
        if(!data || data.trim()==='')  return [];
        return JSON.parse(data)
    } catch (error) {
        console.log('Error on read to file', error.message);
        return [];
    }
}

export {write, read};