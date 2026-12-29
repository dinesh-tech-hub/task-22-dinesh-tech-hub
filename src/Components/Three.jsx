import React from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box'

function Dashboard() {
    return(
        <div>
            <Typography variant="h3"
            sx={{textAlign: "center"}}>Course Dashboard</Typography>
            <Grid container
            sx={{display: 'flex', justifyContent: "space-between"}}>
                <Grid 
                    size={{xs: 12, sm: 12, md: 12, lg: 3.5, xl: 3.5}}
                    sx={{height: "auto"}}>
                        <Typography
                        variant="h4"
                        sx={{display: "flex", justifyContent: "center", alignItems: "center", fontWeight: "bold", backgroundColor: "black", color: 'white'}}>
                            Course Name
                        </Typography>
                        <Grid container>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "lightgrey",color: 'black'}}>Shiv</Grid>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "darkgray", color: "black"}}>Ram</Grid>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "lightgrey",color: 'black'}}>Lakshman</Grid>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "darkgray", color: "black"}}>Bheem</Grid>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "lightgrey",color: 'black'}}>Raju</Grid>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "darkgray", color: "black"}}>Jaggu</Grid>
                        </Grid>
                    </Grid>
                <Grid 
                size={{xs: 12, sm: 12, md: 12, lg: 3.5, xl: 3.5}}
                sx={{height: "auto", backgroundColor: "brown"}}>
                    <Typography
                        variant="h4"
                        sx={{display: "flex", justifyContent: "center", alignItems: "center", fontWeight: "bold", backgroundColor: "black", color: 'white'}}>
                            Trainer
                        </Typography>
                        <Grid container>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "lightgrey",color: 'black'}}>A</Grid>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "darkgray", color: "black"}}>A</Grid>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "lightgrey",color: 'black'}}>C</Grid>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "darkgray", color: "black"}}>B</Grid>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "lightgrey",color: 'black'}}>A</Grid>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "darkgray", color: "black"}}>C</Grid>
                        </Grid>
                    
                </Grid>
                <Grid 
                size={{xs: 12, sm: 12, md: 12, lg: 3.5, xl: 3.5}}
                sx={{height: "auto",  backgroundColor: "aqua"}}>
                    <Typography
                        variant="h4"
                        sx={{display: "flex", justifyContent: "center", alignItems: "center", fontWeight: "bold", backgroundColor: "black", color: 'white'}}>
                            Duration
                        </Typography>
                        <Grid container>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "lightgrey",color: 'black'}}>3 months</Grid>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "darkgray", color: "black"}}>4 months</Grid>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "lightgrey",color: 'black'}}>3 months</Grid>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "darkgray", color: "black"}}>6 months</Grid>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "lightgrey",color: 'black'}}>3 months</Grid>
                            <Grid 
                            size={{xs: 12, sm: 12, md: 12, lg: 12, xl: 12}}
                            sx={{display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "darkgray", color: "black"}}>4 months</Grid>
                        </Grid>
                    </Grid>
            </Grid>
        </div>
    )
}

export default Dashboard