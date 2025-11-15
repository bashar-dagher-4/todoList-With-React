
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';


export default function SnackBar({open , toastName}) {
  return (
    <div>
    <Snackbar open={open} autoHideDuration={2000} >
        <Alert
            severity="success"
            variant="filled"
            sx={{ width: '100%' }}
        >
            {toastName}
        </Alert>
    </Snackbar>
    </div>
  );
}