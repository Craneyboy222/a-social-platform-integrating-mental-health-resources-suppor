import fs from 'fs';
import path from 'path';

export const uploadFile = (file, directory) => {
  const uploadPath = path.join(__dirname, directory, file.name);
  return new Promise((resolve, reject) => {
    file.mv(uploadPath, (err) => {
      if (err) reject(err);
      resolve(uploadPath);
    });
  });
};

export const deleteFile = (filePath) => {
  return new Promise((resolve, reject) => {
    fs.unlink(filePath, (err) => {
      if (err) reject(err);
      resolve();
    });
  });
};