import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      let displayMessage = 'Upload Failed : ';

      // 1. Try to get the message from the ResponseVO body
      if (err.error && typeof err.error === 'object') {
        const backendMessage = err.error.message || '';
        
        //If message contains ": ", extract only the specific reason
        if (backendMessage.includes(': ')) {
          displayMessage = backendMessage.split(': ').slice(1).join(': ').trim();
        } else if (backendMessage) {
          displayMessage = backendMessage;
        }
      } 
      // 2. Handle cases where err.error is just a plain string
      else if (typeof err.error === 'string' && err.error.length < 200) {
        displayMessage = err.error;
      }
      // 3. Fallback to the HTTP status text if body is empty (e.g., "Not Found")
      else {
        displayMessage = err.statusText || displayMessage;
      }

      // Log technical traceId for support in the background
      if (err.error?.traceId) {
        console.error(`[Support ID: ${err.error.traceId}]`);
      }

      return throwError(() => displayMessage);
    })
  );
};