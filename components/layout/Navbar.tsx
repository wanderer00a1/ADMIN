"use client";

import { useSession, signOut } from "next-auth/react";
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Box,
  IconButton,
  Tooltip,
  Chip,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import SchoolIcon from "@mui/icons-material/School";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "#fff",
        borderBottom: "1px solid",
        borderColor: "divider",
        color: "text.primary",
        zIndex: (t) => t.zIndex.drawer - 1,
      }}
    >
      <Toolbar sx={{ gap: 1 }}>
        <SchoolIcon color="primary" />
        <Typography
          variant="h6"
          fontWeight={700}
          sx={{ flexGrow: 1, color: "primary.main" }}
        >
          ADMINX
        </Typography>

        {session?.user && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Chip
              avatar={
                <Avatar
                  src={session.user.image ?? undefined}
                  alt={session.user.name ?? ""}
                />
              }
              label={session.user.name}
              variant="outlined"
              size="small"
            />
            <Tooltip title="Sign out">
              <IconButton
                onClick={() => signOut({ callbackUrl: "/login" })}
                size="small"
              >
                <LogoutIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}
