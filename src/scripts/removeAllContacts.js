import { writeContacts } from '../utils/writeContacts.js';

export const removeAllContacts = async () => {
  try {
    await writeContacts([]);

    console.log('Veritabanındaki tüm kişiler başarıyla silindi.');
  } catch (error) {
    console.error('Kişiler silinirken bir hata oluştu:', error);
  }
};

removeAllContacts();
