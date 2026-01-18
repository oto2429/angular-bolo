import { Routes } from '@angular/router';
import { RouterModule } from '@angular/router';
import { Home } from './main pages/home/home';
import { Rooms } from './main pages/rooms/rooms';
import { Hotels } from './main pages/hotels/hotels';
import { Notfound } from './main pages/notfound/notfound';
import { Signup } from './main pages/signup/signup';
import { Signin } from './main pages/signin/signin';
import { Profile } from './main pages/profile/profile';
import { EmailVerify } from './email-verify/email-verify';
import { BookedRooms } from './main pages/booked-rooms/booked-rooms';
import { RoomBooking } from './main pages/room-booking/room-booking';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'rooms',
        component: Rooms
    },
    {
        path: 'hotels',
        component: Hotels
    },
    {
        path: 'room-booking/:id',
        component: RoomBooking
    },
    {
        path: 'bookedrooms',
        component: BookedRooms
    },
    {
        path: 'signup',
        component: Signup
    },
    {
        path: 'register',
        redirectTo: '/signup',
        pathMatch: 'full'
    },
    {
        path: 'signin',
        component: Signin
    },
    {
        path: 'login',
        redirectTo: '/signin',
        pathMatch: 'full'
    },
    {
        path: 'verify-email', 
        component: EmailVerify
    },
    {
        path: 'profile',
        component: Profile
    },
    {
        path: '**',
        component:Notfound
    }
];
