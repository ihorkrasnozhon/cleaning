import React, { useState } from "react";
import MyCustomTabs from "../../components/CustomTabs/CustomTabs";

const SelectorPage = () => {
    const [tabIndex, setTabIndex] = useState(0);
    const labels = ["Kitchen", "Bathroom", "Bedroom", "Outdoor", "Laundry", "Living room", "Extra task", "Basement"];

    return (
        <div style={{ padding: "20px" }}>
            <MyCustomTabs
                labels={labels}
                activeTab={tabIndex}
                onChange={setTabIndex}
                completedTabs={[0, 1,2]}
            />
        </div>
    );
};

export default SelectorPage;
