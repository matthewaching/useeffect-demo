type Props = {
    emoji: string,
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => void,
    onMouseEnter: (event: React.MouseEvent<HTMLButtonElement>) => void,
};

function stallComponent(ms: number = 1) {
    const startTime = performance.now();
    while (performance.now() - startTime < ms) {
        // Do nothing for 1 ms per item to emulate extremely slow code
    }
};

const EmojiButton = ({ emoji, onClick, onMouseEnter }: Props) => {
    stallComponent(10);

    return (
        <button id={emoji} className='emojiButton' onClick={onClick} onMouseEnter={onMouseEnter}>
            {emoji}
        </button>
    );
};

export default EmojiButton;