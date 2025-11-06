import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeLastContact = async () => {
  try {
    const existingContacts = await readContacts();

    if (existingContacts.length === 0) {
      console.log('Kişi listesi zaten boş. Silinecek bir kişi bile yok.');
      return;
    }

    const removedContact = existingContacts.pop();

    await writeContacts(existingContacts);

    console.log('Son kişi başarıyla silindi.');

    if (removedContact && removedContact.name) {
      console.log(`Silinen kişi: ${removedContact.name}`);
    }
    console.log(
      `Veritabanındaki toplam kişi sayısı: ${existingContacts.length}`,
    );
  } catch (error) {
    console.error('Son kişi silinirken bir hata oluştu:', error);
  }
};

removeLastContact();
