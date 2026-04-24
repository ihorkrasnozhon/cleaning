import './styles.css';

export default function Timer() {
    const timeButtons = ['+15m', '+30m', '+60m'];

    function countRadius (radius, progress) {
        return [6.28*radius, 6.28*radius-(progress/100)*6.28*radius] ;
    }

    const [dashArray, dashOffset] = countRadius(44, 60);

    return (
        <div className="timer-container">
            <div className="timer-circle-wrapper">
                <svg className="timer-svg" viewBox="0 0 100 100">
                    <circle className="circle-bg" cx="50" cy="50" r="44" />
                    <circle className="circle-progress" cx="50" cy="50" r="44" strokeDasharray={dashArray} strokeDashoffset={dashOffset}/>
                </svg>
                <div className="timer-text">23:00</div>
            </div>

            <div className="time-actions">
                {timeButtons.map((btn) => (
                    <button key={btn} className="add-time-btn">
                        {btn}
                    </button>
                ))}
            </div>
        </div>
    );
}
