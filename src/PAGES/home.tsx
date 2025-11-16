//Importamos el useSelector del react-redux
import { useDispatch, useSelector } from 'react-redux'
// Importamos lo que necesitamos para el tipo del selector()
import type { RootState } from '../store/index';
//Importamos las acciones que están en el fichero authSlice.ts
import { authActions } from '../store/authSlice';
import { Box, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

    function Home(){
      const navigate = useNavigate()
      const dispatch = useDispatch()

        //Almacenamos en la variable userData lo que obtenemos del store usando el hook useSelector
        const userData = useSelector((state: RootState) => state.authenticator)
        //Comprobamos por la consola qué obtenemos del store
        console.log(userData)

        function HandleAction(){
            dispatch(authActions.logout())
            //Uso el mismo dispacht para salir que para entrar solo que en ved de login, pongo logout y como es un metodo voy que solo indica la salida
            //no me pide ningun parametro como nombre o rol
            navigate("/")
            //navigate(/) es para ir al root A.K.A el login de inicio
            //todo esto es simplemente un onclick del boton de mas abajo en el que solamente pone salir
        }

    return <>
        <Box>
            <Typography>home de david, Hola soy {userData.userName} y tengo el rol de {userData.userRol}</Typography>
            <br/>

            <Button variant='contained' fullWidth type='submit' onClick={HandleAction}>
                Salir
            </Button>
        </Box>
    </>
}
export default Home
