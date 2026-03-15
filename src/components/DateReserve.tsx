'use client'

import * as React from 'react'
import dayjs, { Dayjs } from 'dayjs'

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'

export default function DateReserve(){

    const [value,setValue] = React.useState<Dayjs | null>(dayjs())

    return(
        <LocalizationProvider dateAdapter={AdapterDayjs}>
           <DatePicker
                label="Select Date"
                value={value}
                onChange={(newValue)=>setValue(newValue)}
                slotProps={{
                    textField:{
                    variant:"standard",
                    sx:{
                        width:200,
                        "& .MuiSvgIcon-root":{
                        color:"black"
                        }
                    }
                    }
                }}
                />
        </LocalizationProvider>
    )
}