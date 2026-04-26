import Header from "../../components/Header/Header";
import './styles.css'
import TabsSelector from "../../components/TabsSelector/TabsSelector";
import Button from "../../components/Button/Button";


export default function TaskInProgress2 () {

    return (
        <div className={'page-container'}>
            <Header/>
            <div className="content-wrapper">
            <TabsSelector/>
            </div>
            <Button/>

        </div>
    )
}
