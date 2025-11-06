import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';

export const addOneContact = async () => {
  try {
    const existingContacts = await readContacts();
    const newContacts = createFakeContact();
    const allContacts = [...existingContacts, newContacts];
    await writeContacts(allContacts);

    console.log('Başarıyla 1 yeni kişi eklendi.');
    console.log(`Veritabanındaki toplam kişi sayısı: ${allContacts.length}`);
  } catch (error) {
    console.error('Kişi eklenirken bir hata oluştu:', error);
  }
};

addOneContact();
