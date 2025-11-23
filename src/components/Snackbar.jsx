import { useState } from 'react';
import Snackbar from '@mui/material/Snackbar';
let newMsg

export default function SnackbarFunction({open,msg}) {
 return (
    <div>
      <Snackbar
        open={open}
        autoHideDuration={2000}
        message={msg}
      />
    </div>
  );
}