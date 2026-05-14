import Typography from "@mui/material/Typography";
import * as React from "react";

export default function ListLabel ({title})  {
    return (
    <Typography sx={{mt: -2}} variant="h6" component="div">
        {title}
    </Typography>
)
}
