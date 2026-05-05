"use client";

import {
  Box,
  Avatar,
  Typography,
  Grid,
  Paper,
  Chip,
  Divider,
  Button,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import BusinessIcon from "@mui/icons-material/Business";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Link from "next/link";
import { User } from "@/types/user";

const InfoRow = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) => (
  <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, py: 1 }}>
    <Box sx={{ color: "primary.main", mt: 0.2 }}>{icon}</Box>
    <Box>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2" fontWeight={500}>
        {value}
      </Typography>
    </Box>
  </Box>
);

export default function UserCard({ user }: { user: User }) {
  return (
    <Box>
      <Button
        component={Link}
        href="/dashboard/users"
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 3 }}
      >
        Back to Users
      </Button>

      <Paper sx={{ p: 4, borderRadius: 3 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 3,
            mb: 4,
            flexWrap: "wrap",
          }}
        >
          <Avatar
            src={user.image}
            alt={`${user.firstName} ${user.lastName}`}
            sx={{
              width: 100,
              height: 100,
              border: "4px solid",
              borderColor: "primary.light",
            }}
          />
          <Box>
            <Typography variant="h4" fontWeight={700}>
              {user.firstName} {user.lastName}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              @{user.username}
            </Typography>
            <Box sx={{ mt: 1, display: "flex", gap: 1, flexWrap: "wrap" }}>
              <Chip
                label={user.gender}
                size="small"
                color={user.gender === "female" ? "secondary" : "primary"}
              />
              <Chip label={`Age ${user.age}`} size="small" variant="outlined" />
              <Chip
                label={`DOB: ${user.birthDate}`}
                size="small"
                variant="outlined"
              />
            </Box>
          </Box>
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" fontWeight={700} gutterBottom>
              Contact
            </Typography>
            <InfoRow
              icon={<EmailIcon fontSize="small" />}
              label="Email"
              value={user.email}
            />
            <InfoRow
              icon={<PhoneIcon fontSize="small" />}
              label="Phone"
              value={user.phone}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" fontWeight={700} gutterBottom>
              Company
            </Typography>
            <InfoRow
              icon={<BusinessIcon fontSize="small" />}
              label="Company"
              value={user.company?.name}
            />
            <InfoRow
              icon={<BusinessIcon fontSize="small" />}
              label="Title"
              value={user.company?.title}
            />
            <InfoRow
              icon={<BusinessIcon fontSize="small" />}
              label="Department"
              value={user.company?.department}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" fontWeight={700} gutterBottom>
              Address
            </Typography>
            <InfoRow
              icon={<LocationOnIcon fontSize="small" />}
              label="Full Address"
              value={`${user.address?.address}, ${user.address?.city}, ${user.address?.state} ${user.address?.postalCode}, ${user.address?.country}`}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" fontWeight={700} gutterBottom>
              Banking
            </Typography>
            <InfoRow
              icon={<BusinessIcon fontSize="small" />}
              label="Card Type"
              value={user.bank?.cardType}
            />
            <InfoRow
              icon={<BusinessIcon fontSize="small" />}
              label="Card Number"
              value={`•••• ${user.bank?.cardNumber?.slice(-4)}`}
            />
            <InfoRow
              icon={<BusinessIcon fontSize="small" />}
              label="Currency"
              value={user.bank?.currency}
            />
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
