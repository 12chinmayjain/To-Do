import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyA6Q6onlKp2UpyPL_4iAVrH8lijHp0HzIs',
  authDomain: 'authenticator-9241e.firebaseapp.com',
  projectId: 'authenticator-9241e',
  storageBucket: 'authenticator-9241e.firebasestorage.app',
  messagingSenderId: '137017894614',
  appId: '1:137017894614:web:37ac46b552105793c20b77',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('to-do');
}
