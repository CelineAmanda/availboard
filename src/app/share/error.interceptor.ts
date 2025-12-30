import {
  HttpErrorResponse,
  HttpInterceptorFn
} from '@angular/common/http';
import {inject} from '@angular/core';
import {catchError, throwError} from "rxjs";
import {Router} from '@angular/router';
import {MatSnackBar} from '@angular/material/snack-bar';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {

      if (error.status === 401) {
        router.navigate(['/login']);
        return throwError(() => error);
      }

      if (error.status === 403) {
        snackBar.open('You do not have permission to perform this action.', 'Dismiss', {
          duration: 6000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
        });
        return throwError(() => error);
      }

      if (error.status === 0) {
        snackBar.open('Network error. Check your connection and try again.', 'Dismiss', {
          duration: 6000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
        });
        return throwError(() => error);
      }

      if (error.status >= 500) {
        snackBar.open(toUserMessage(error), 'Dismiss', {
          duration: 6000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
        });
        return throwError(() => error);
      }

      return throwError(() => error);
    })
  );
};

function toUserMessage(error: HttpErrorResponse): string {
  const backendMessage =
    (typeof error.error === 'object' && error.error?.message) ||
    (typeof error.error === 'string' ? error.error : null);

  if (backendMessage) return backendMessage;

  return 'Server error. Please try again in a moment.';
}
