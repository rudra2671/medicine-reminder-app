import React from "react";
import { Platform } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function CrossPlatformDateTimePicker({ value, onChange, mode = "date" }) {
  if (Platform.OS === "web") {
    // Web fallback
    return (
      <input
        type={mode === "date" ? "date" : "time"}
        value={
          mode === "date"
            ? value.toISOString().split("T")[0]
            : value.toTimeString().slice(0, 5)
        }
        onChange={(e) => {
          if (mode === "date") {
            const [year, month, day] = e.target.value.split("-");
            const newDate = new Date(value);
            newDate.setFullYear(year, month - 1, day);
            onChange(newDate);
          } else {
            const [hour, minute] = e.target.value.split(":");
            const newDate = new Date(value);
            newDate.setHours(hour, minute);
            onChange(newDate);
          }
        }}
        style={{
          padding: 10,
          borderRadius: 6,
          border: "1px solid #ccc",
          fontSize: 16,
        }}
      />
    );
  }

  // Native iOS/Android picker
  return (
    <DateTimePicker
      value={value}
      mode={mode}
      display="default"
      onChange={(event, selectedDate) => {
        if (selectedDate) onChange(selectedDate);
      }}
    />
  );
}
