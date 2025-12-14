import {Component, inject} from '@angular/core';
import {ProfileService} from '../service/profile.service';
import {Observable, tap} from 'rxjs';
import { MeResult } from '../models/meResult';
import { AsyncPipe, DatePipe} from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [AsyncPipe, DatePipe],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  private profileService = inject(ProfileService);

  me$: Observable<MeResult> = this.profileService.me().pipe(
    tap(me => console.log('ME from API:', me))
  );
}
