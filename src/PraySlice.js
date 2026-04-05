import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

// MUI.COM
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';

export const fetchPray = createAsyncThunk("prayApi/fetchPray", async ({city, country}) => {
    const response = await axios.get(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=4`)
    const responseDateH = response.data.data.date.hijri.date
    const responseDateM = response.data.data.date.readable
    // const responseCuntry = 
    // const responseCity = 
    const responseTimmings = response.data.data.timings
    const responseFajr = response.data.data.timings.Fajr
    const responseDhuhr = response.data.data.timings.Dhuhr
    const responseAsr = response.data.data.timings.Asr
    const responseMaghrib = response.data.data.timings.Maghrib
    const responseIsha = response.data.data.timings.Isha
    
    console.log("city, country", city,country)
    console.log(responseTimmings)
    console.log(responseDateH)
    console.log("======",response)

    return {responseDateH, responseDateM, responseFajr, responseDhuhr, responseAsr, responseMaghrib, responseIsha, responseTimmings}
})

export const PraySlice = createSlice({
    name: "prayApi",

    initialState:{
        pray: {}
    },

    extraReducers(builder) {
        builder.addCase(fetchPray.fulfilled, (state, action) => {
            state.pray = action.payload
        })
    }

})

export default PraySlice.reducer