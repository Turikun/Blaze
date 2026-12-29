import fs from 'fs';

const localfiledeletion = async (localFilePath) => {
  if(!localFilePath) return;
  try{
    await fs.promises.unlink(localFilePath)
  }
  catch(error){
    if(error.code === 'ENOENT') return;
    throw new Error("File deletion failed")
  }
}

export { localfiledeletion }
