/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from 'react'
import '../App.css'
import { fakeFetch, type RabbitData } from './apis';
// import EmojiMenu from './EmojiMenu';

const Card = ({ rabbitId, menuItems }: { rabbitId: string, menuItems: string[] }) => {
    const [data, setData] = useState<RabbitData>({});
    const [matchedPreferences, setMatchedPreferences] = useState<{ likes: string[], dislikes: string[] }>({});
    const [notes, setNotes] = useState('');

    // useEffect to fetch rabbit data without race condition
    useEffect(() => {
        if (rabbitId) {
            (async () => {
                const response = await fakeFetch(rabbitId);
                setData(response.data);
            })();
        }
    }, [rabbitId]);

    // useEffect to match dinner preferences
    useEffect(() => {
        const fetchedPreferences: string[] = data?.preferences || [];
        const likes: string[] = [];
        const dislikes: string[] = [];

        menuItems.forEach((item) => {
            if (fetchedPreferences.includes(item)) {
                likes.push(item);
            } else {
                dislikes.push(item);
            }
        });

        setMatchedPreferences({ likes, dislikes });
    }, [data, menuItems]);

    // useEffect to reset component
    useEffect(() => {
        setNotes('');
    }, [rabbitId]);

    const handleNoteChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => setNotes(event.target.value);

    return (
        <div className='card'>
            <div className='section picture'>
                <img src={data.imgUrl} alt={data.name} className='avatarLarge' />
            </div>
            <div className='section'>
                <label>Name</label>
                <span className='name'>{data.name}</span>
            </div>
            <div className='section preferences'>
                <label>Dinner Preferences</label>
                <div className='preferencesList'>
                    <div className='likes'>
                        {matchedPreferences?.likes?.map((preference, index) => (
                            <div key={index} className='preference'>✔️ {preference}</div>
                        ))}
                    </div>
                    <div className='dislikes'>
                        {matchedPreferences?.dislikes?.map((preference, index) => (
                            <div key={index} className='preference'>❌ {preference}</div>
                        ))}
                    </div>
                </div>
            </div>
            <div className='description section'>
                <label>Notes</label>
                <textarea value={notes} onChange={handleNoteChange}>{notes}</textarea>
            </div>
            {/* <EmojiMenu /> */}
        </div>
    )
}

export default Card;