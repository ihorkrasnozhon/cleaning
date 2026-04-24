import Header from "../../components/Header/Header";
import './styles.css'
import TaskGrid from "../../components/TaskGrid/TaskGrid";
import Button from "../../components/Button/Button";
import Timer from "../../components/Timer/Timer";

export default function TaskInProgress () {

    return (
        <div className={'page-container'}>
            <Header/>

            <Timer/>

            <TaskGrid/>

            <Button/>
        </div>
    )
}
