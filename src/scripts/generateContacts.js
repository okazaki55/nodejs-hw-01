import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';

const generateContacts = async (number) => {
  try {
    const existingContacts = await readContacts();

    const newContacts = [];
    for (let i = 0; i < number; i++) {
      newContacts.push(createFakeContact());
    }

    const allContacts = [...existingContacts, ...newContacts];

    await writeContacts(allContacts);

    console.log(`Başarıyla ${number} yeni kişi eklendi`);
    console.log(`Veritabanındaki toplam kişi sayısı: ${allContacts.length}`);
  } catch (error) {
    console.error('Kişiler oluturulurken bir hata oluştu:', error);
  }
};

generateContacts(5);
