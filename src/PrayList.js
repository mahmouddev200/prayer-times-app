import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import React from 'react';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPray } from './PraySlice';
import { useEffect, useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import moment from 'moment/moment';



export default function PrayList(){

    const [country, setCountry] = useState('EG');
    const [city, setCity] = useState('Cairo');
    const [timer, setTimer] = useState(10)

    const dispatch = useDispatch()

    const DataPray = useSelector((state) => {
        return state.pray.pray
    })

    useEffect(() => {
        dispatch(fetchPray({city, country}))
    }, [city, country])

    useEffect(() => {
        let interval = setInterval(() => {
            setTimer((t) => {
                return t - 1
            })
            setupCountdownTimer()
        }, 1000);
        return () => {
            clearInterval(interval)
        }
    }, [])

    function setupCountdownTimer() {
        const timeNow = moment()
        let nextPrayer = null

        const Isha = DataPray.responseTimings
        console.log(Isha)

    }

    function handleSearsh(){
        if(city && country){
            
            dispatch(fetchPray({city, country}))
        }
        
    }
    return(
        <div >
            <Container maxWidth="sm" style={{background: "#020024", background: "linear-gradient(to bottom, #0f2027, #203a43, #2c5364)", padding: "20px", marginTop: "10px", marginBottom: "10px", borderRadius: "80px", boxShadow: "0px 7px 15px rgba(0,0,0,0.4)" }}>
                <Typography gutterBottom sx={{ color: '#ffd700', fontSize: 80 }}>
                    مواقيت الصلاة
                    <hr/>
                    <div style={{display: "flex", justifyContent: "space-around"}}>
                        <TextField style={{ backgroundColor: "rgba(22, 160, 133, 0.2)" }} onChange={(e) => {setCountry(e.target.value)}} id="outlined-basic" label="أدخل الدولة باللغة الإنجليزية" variant="outlined" />
                    
                        <TextField style={{ backgroundColor: "rgba(22, 160, 133, 0.2)", color: "white", margin: "0px 10px" }} color="success" onChange={(e) => {setCity(e.target.value)}} id="outlined-basic" label= "أدخل المدينة باللغة الإنجليزية" variant="outlined" />
                    
                        <Button onClick={handleSearsh} variant="contained" color="success">عرض مواقيت الصلاة</Button>
                    </div>
                    <div style={{border: "2px solid #ffd700", padding: "0px", borderRadius: "100px", margin: "10px"}}>
                        <h6>متبقي لصلاة الظهر</h6>
                        {timer}
                    </div>
                    <br/>
                    <Typography style={{ color: '#ffd700', fontSize: 30  }} variant="h5" component="div">
                            {DataPray.responseDateM},  {DataPray.responseDateH} :التاريخ
                    </Typography>
                    <hr/>
                </Typography>
                {/* CARD */}
                <Card className='pray' sx={{ transition: "0.3s", backgroundColor: "rgba(22, 160, 133, 0.2)", minWidth: 275, marginTop: "50px", boxShadow: "0px 7px 15px rgba(0,0,0,0.4)" }}>
                    <CardContent>
                        <Typography gutterBottom sx={{ color: '#ffd700', fontSize: 30 }}>
                         صلاة الفجر
                        </Typography>
                        <Typography style={{ color: "white" }} variant="h5" component="div">
                            {DataPray.responseFajr}
                        </Typography>
                    </CardContent>
                </Card>
                {/* === CARD === */}
                {/* CARD */}
                <Card className='pray' sx={{ backgroundColor: "rgba(22, 160, 133, 0.2)", minWidth: 275, marginTop: "50px", boxShadow: "0px 7px 15px rgba(0,0,0,0.4)" }}>
                    <CardContent>
                        <Typography gutterBottom sx={{ color: '#ffd700', fontSize: 30 }}>
                            صلاة الظهر
                        </Typography>
                        <Typography style={{ color: "white" }} variant="h5" component="div">
                            {DataPray.responseDhuhr}
                        </Typography>
                    </CardContent>
                </Card>
                {/* === CARD === */}
                {/* CARD */}
                <Card className='pray' sx={{ backgroundColor: "rgba(22, 160, 133, 0.2)", minWidth: 275, marginTop: "50px", boxShadow: "0px 7px 15px rgba(0,0,0,0.4)" }}>
                    <CardContent>
                        <Typography gutterBottom sx={{ color: '#ffd700', fontSize: 30 }}>
                         صلاة العصر 
                        </Typography>
                        <Typography style={{ color: "white" }} variant="h5" component="div">
                            {DataPray.responseAsr}
                        </Typography>
                    </CardContent>
                </Card>
                {/* === CARD === */}
                {/* CARD */}
                <Card className='pray' sx={{ backgroundColor: "rgba(22, 160, 133, 0.2)", minWidth: 275, marginTop: "50px", boxShadow: "0px 7px 15px rgba(0,0,0,0.4)" }}>
                    <CardContent>
                        <Typography gutterBottom sx={{ color: '#ffd700', fontSize: 30 }}>
                         صلاة المغرب 
                        </Typography>
                        <Typography style={{ color: "white" }} variant="h5" component="div">
                            {DataPray.responseMaghrib}
                        </Typography>
                    </CardContent>
                </Card>
                {/* === CARD === */}
                {/* CARD */}
                <Card className='pray' sx={{ backgroundColor: "rgba(22, 160, 133, 0.2)", minWidth: 275, marginTop: "50px", boxShadow: "0px 7px 15px rgba(0,0,0,0.4)" }}>
                    <CardContent>
                        <Typography gutterBottom sx={{ color: "#ffd700", fontSize: 30 }}>
                         صلاة العشاء
                        </Typography>
                        <Typography style={{ color: "white" }} variant="h5" component="div">
                            {DataPray.responseIsha}
                        </Typography>
                    </CardContent>
                </Card>
                {/* === CARD === */}
            </Container>
        </div>
    )
}