import { PATH_DB } from '../constants/contacts.js';
import fs from 'fs/promises';

export const writeContacts = async (updatedContacts) => {
  try {
    const dataTowrite = JSON.stringify(updatedContacts, null, 2);
    await fs.writeFile(PATH_DB, dataTowrite, 'utf-8');
  } catch (error) {
    console.error('Dosyaya yazılırken bir hata oluştu:', error);
  }
};
