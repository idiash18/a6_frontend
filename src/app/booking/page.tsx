'use client'

import { TextField, Select, MenuItem, Button } from "@mui/material"
import DateReserve from "@/components/DateReserve"

export default function BookingPage() {
  return (
    <main className="pt-[60px] p-8 bg-white text-black min-h-screen">

      <h1 className="text-3xl font-bold text-center mb-6">
        Venue Booking
      </h1>

    <form className="flex justify-center items-end gap-6">        <TextField
          name="Name-Lastname"
          label="Name-Lastname"
          variant="standard"
          sx={{ width:200}}
        />

        <TextField
          name="Contact-Number"
          label="Contact-Number"
          variant="standard"
          sx={{ width:200}}
        />

        <Select
          id="venue"
          defaultValue="Bloom"
          variant="standard"
          sx={{ width:200, mt:1 }}
        >
          <MenuItem value="Bloom">The Bloom Pavilion</MenuItem>
          <MenuItem value="Spark">Spark Space</MenuItem>
          <MenuItem value="GrandTable">The Grand Table</MenuItem>
        </Select>

        <DateReserve/>

        <Button variant="contained" name="Book Venue">
          BOOK VENUE
        </Button>

      </form>

    </main>
  )
}