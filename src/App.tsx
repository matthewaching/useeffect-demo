import { useEffect, useState } from 'react'
import jinuImage from './assets/jinu.jpg'
import dodoImage from './assets/dodo.jpg'
import './App.css'
import Card from './components/Card';

function App() {
    const [selectedRabbit, setSelectedRabbit] = useState('jinu');
    const [selectedMenuItems, setSelectedMenuItems] = useState<string[]>([]);

    // useEffect(() => {
    //     console.log(`THE CURRENT RABBIT IS: ${selectedRabbit.toUpperCase()}`);

    //     return () => console.log(`CLEANING UP RABBIT: ${selectedRabbit.toUpperCase()}`);
    // }, [selectedRabbit]);

    const handleAvatarClick = (event: React.MouseEvent<HTMLDivElement>) => {
        setSelectedRabbit(event.currentTarget.id);
    };

    const handleMenuItemChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked) {
            setSelectedMenuItems([...selectedMenuItems, event.target.value]);
        } else {
            setSelectedMenuItems(selectedMenuItems.filter(item => item !== event.target.value));
        }
    }

    // console.log(`RENDERING RABBIT: ${selectedRabbit.toUpperCase()}`);

    return (
        <div className='cardContainer'>
            <div className='header'>
                <div className='avatars'>
                    <div
                        id="jinu"
                        className={`avatar ${selectedRabbit === 'jinu' ? 'selected' : ''}`}
                        onClick={handleAvatarClick}
                    >
                        <img src={jinuImage} alt='Jinu' />
                    </div>
                    <div
                        id="dodo"
                        className={`avatar ${selectedRabbit === 'dodo' ? 'selected' : ''}`}
                        onClick={handleAvatarClick}
                    >
                        <img src={dodoImage} alt='Dodo' />
                    </div>
                </div>
                <div className='menu'>
                    <div className='menuItem'>
                        <input type="checkbox" id="romaine" name="romaine" value="romaine" onChange={handleMenuItemChange} />
                        <label htmlFor="romaine"> Romaine</label><br />
                    </div>
                    <div className='menuItem'>
                        <input type="checkbox" id="spinach" name="spinach" value="spinach" onChange={handleMenuItemChange} />
                        <label htmlFor="spinach"> Spinach</label><br />
                    </div>
                    <div className='menuItem'>
                        <input type="checkbox" id="cucumber" name="cucumber" value="cucumber" onChange={handleMenuItemChange} />
                        <label htmlFor="cucumber"> Cucumber</label><br />
                    </div>
                    <div className='menuItem'>
                        <input type="checkbox" id="banana" name="banana" value="banana" onChange={handleMenuItemChange} />
                        <label htmlFor="banana"> Banana</label><br />
                    </div>
                </div>
            </div>
            <Card rabbitId={selectedRabbit} menuItems={selectedMenuItems} />
        </div>
    )
}

export default App;