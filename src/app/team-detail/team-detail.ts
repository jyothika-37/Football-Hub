import { ChangeDetectorRef, Component } from '@angular/core';
import { Football } from '../football';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-team-detail',
  imports: [],
  templateUrl: './team-detail.html',
  styleUrl: './team-detail.css',
})
export class TeamDetail {
  singleData: any;
  teamId: any;

  constructor(private football: Football, private cdr: ChangeDetectorRef, private ar: ActivatedRoute) {}

  ngOnInit() {
    this.teamId = this.ar.snapshot.params['id'];
    this.football.getSingleTeam(this.teamId).subscribe((res: any) => {
      this.singleData = res.teams[0];
      this.cdr.detectChanges();
    });
  }
}

