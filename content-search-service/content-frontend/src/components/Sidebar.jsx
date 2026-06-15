import {
  Drawer,
  List,
  ListItemButton,
  ListItemText
} from "@mui/material";

import { Link } from "react-router-dom";

const menu = [
  ["Dashboard","/dashboard"],
  ["Create Content","/create"],
  ["Drafts","/drafts"],
  ["Published","/published"],
  ["Search","/search"],
  ["Settings","/settings"]
];

export default function Sidebar() {

  return (
    <Drawer
      variant="permanent"
      sx={{
        width:240,
        "& .MuiDrawer-paper":{
          width:240
        }
      }}
    >

      <List>

        {menu.map((item,index)=>(
          <ListItemButton
            component={Link}
            to={item[1]}
            key={index}
          >
            <ListItemText
              primary={item[0]}
            />
          </ListItemButton>
        ))}

      </List>

    </Drawer>
  );
}