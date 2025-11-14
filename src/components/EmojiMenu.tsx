import { useEffect, useRef, useState } from "react";
import EmojiButton from "./EmojiButton";

const emojis = [
    '\u{1F600}', '\u{1F601}', '\u{1F602}', '\u{1F603}', '\u{1F604}', '\u{1F605}', '\u{1F606}', '\u{1F607}', '\u{1F608}', '\u{1F609}',
    '\u{1F60A}', '\u{1F60B}', '\u{1F60C}', '\u{1F60D}', '\u{1F60E}', '\u{1F60F}', '\u{1F610}', '\u{1F611}', '\u{1F612}', '\u{1F613}',
    '\u{1F614}', '\u{1F615}', '\u{1F616}', '\u{1F617}', '\u{1F618}', '\u{1F619}', '\u{1F61A}', '\u{1F61B}', '\u{1F61C}', '\u{1F61D}',
    '\u{1F61E}', '\u{1F61F}', '\u{1F620}', '\u{1F621}', '\u{1F622}', '\u{1F623}', '\u{1F624}', '\u{1F625}', '\u{1F626}', '\u{1F627}',
    '\u{1F628}', '\u{1F629}', '\u{1F62A}', '\u{1F62B}', '\u{1F62C}', '\u{1F62D}', '\u{1F62E}', '\u{1F62F}', '\u{1F630}', '\u{1F631}',
    '\u{1F632}', '\u{1F633}', '\u{1F634}', '\u{1F635}', '\u{1F636}', '\u{1F637}'
];

const EmojiMenu = () => {
    // const [menuAnchor, setMenuAnchor] = useState<HTMLButtonElement | null>(null);
    // const [displayEmoji, setDisplayEmoji] = useState<string>('\u{1F600}');

    const menuRef = useRef<HTMLDivElement | null>(null);

    // useEffect(() => {
    //     const checkMenuClick = (event: MouseEvent) => {
    //         if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
    //             setMenuAnchor(null);
    //         }
    //     }

    //     document.addEventListener('click', checkMenuClick);

    //     return () => document.removeEventListener('click', checkMenuClick);
    // }, []);

    // const toggleEmojiMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    //     const targetNode = event.currentTarget;
    //     event.stopPropagation();
    //     setMenuAnchor(currentAnchor => currentAnchor ? null : targetNode);
    // };

    const handleEmojiSelect = (event: React.MouseEvent<HTMLButtonElement>) => {
        // onEmojiSelected(event.currentTarget.id);
        // setMenuAnchor(null);
    };

    const handleEmojiHover = (event: React.MouseEvent<HTMLButtonElement>) => {
        // setDisplayEmoji(event.currentTarget.id);
    };

    return (
        <>
            {/* <button className='emojiMenuButton' onClick={toggleEmojiMenu}>{displayEmoji}</button>
            {menuAnchor && ( */}
            <div className='emojiMenu' ref={menuRef}>
                {emojis.map(emoji => <EmojiButton key={emoji} emoji={emoji} onClick={handleEmojiSelect} onMouseEnter={handleEmojiHover} />)}
            </div>
            {/* )} */}
        </>
    )
}

export default EmojiMenu;