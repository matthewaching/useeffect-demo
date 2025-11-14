import jinuImage from '../assets/jinu.jpg';
import dodoImage from '../assets/dodo.jpg';

export type RabbitData = {
    id?: string,
    imgUrl?: string,
    name?: string,
    preferences?: string[],
    notes?: string
};

export const fakeFetch = (rabbitId: string): Promise<{ data: RabbitData }> => {
    const timeout = 1;
    // const timeout = rabbitId === 'dodo' ? 1000 : 1;

    return new Promise((resolve) => {
        setTimeout(() => {
            let name;
            let imgUrl;
            let preferences;
            let notes;

            switch (rabbitId) {
                case 'jinu':
                    name = 'Jinu';
                    imgUrl = jinuImage;
                    preferences = ['banana', 'romaine'];
                    notes = '';
                    break;
                case 'dodo':
                    name = 'Dodo';
                    imgUrl = dodoImage;
                    preferences = ['banana', 'spinach'];
                    notes = '';
                    break;
                default:
                    name = `${rabbitId} Name`;
                    imgUrl = '';
                    preferences = [];
                    notes = `Notes for ${rabbitId}`;
            }

            resolve({
                data: {
                    id: rabbitId,
                    imgUrl,
                    name,
                    preferences,
                    notes
                }
            });
        }, timeout);
    });
};