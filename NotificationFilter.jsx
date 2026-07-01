import {
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  Box,
} from "@mui/material";

const filters = [
  { label: "All", value: "" },
  { label: "Placement", value: "placement" },
  { label: "Result", value: "result" },
  { label: "Event", value: "event" },
];

export default function NotificationFilter({
  value,
  onChange,
}) {
  const handleChange = (event, newValue) => {
    // Prevent deselecting all buttons
    if (newValue !== null) {
      onChange(newValue);
    }
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Typography
        variant="h6"
        sx={{ mb: 1, fontWeight: 600 }}
      >
        Filter Notifications
      </Typography>

      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={handleChange}
        size="small"
        color="primary"
        sx={{
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        {filters.map((filter) => (
          <ToggleButton
            key={filter.value}
            value={filter.value}
            sx={{
              textTransform: "none",
              px: 3,
              borderRadius: "8px",
            }}
          >
            {filter.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
}