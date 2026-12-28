import fs from 'fs';

const localfiledeletion = async (localFilePath) => {
  try{
    await fs.promises.unlink(localFilePath)
  }
  catch(error){
    throw new Error("File deletion failed")
  }
}

export { localfiledeletion }
