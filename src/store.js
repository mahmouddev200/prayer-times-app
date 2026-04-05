import { configureStore } from '@reduxjs/toolkit'
import PraySliceApi  from './PraySlice'

export default configureStore({
  reducer: {
    pray: PraySliceApi
  }
})