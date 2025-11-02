import { HttpInterceptorFn } from '@angular/common/http';

export const interceptorInterceptor: HttpInterceptorFn = (req, next) => {

  const jwt: string| null = sessionStorage.getItem('token');

  //exclude the login path
  if(req.url.includes('/login')){
    return next(req);
  }

  if(jwt){
    const newReq = req.clone({
      setHeaders:{
        Authorization: `Bearer ${jwt.trim()}`
      }
    });

    return next(newReq);
  }else{
    console.warn('no jwt found in localstorage');
  }
  return next(req);
};
