import avatarImg from './avatar.jpg';
import './styles.css';

export default function Header () {
    return (
        <header className={'header'}>
            <div className={'header-body'}>
                <button className={'back-button'}>
                    <svg
                        width="24"
                        height="24"
                        viewBox="2 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <line x1="22" y1="12" x2="5" y2="12"/>
                        <polyline points="12 19 5 12 12 5"/>
                    </svg>
                </button>
                <h1>Task in progress</h1>
                <div className={'avatar-container'}>
                    <img className={'avatar-img'} src={avatarImg} alt={''}/>
                </div>
            </div>
            <div className="progress-container">
                <div className="progress-labels">
                    <span className="current-money">58$</span>
                    <span className="total-text">Total earn from tasks</span>
                    <span className="target-money">123$</span>
                </div>
                <div className="progress-bar">
                    <div className="progress-fill" style={{width:`${(58/123)*100}%`}}></div>
                </div>
            </div>
        </header>
    )
}
