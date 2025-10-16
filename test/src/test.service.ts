import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TestService {


  private http = inject(HttpClient)
   private urlBase = 'https://dog.ceo/api/breeds/image/random';
  constructor() { }

   public ObtenerTest(){
    return this.http.get<any>(this.urlBase);
  }
}
