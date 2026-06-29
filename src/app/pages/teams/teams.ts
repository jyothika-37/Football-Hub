import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Card } from '../../ui/card/card';
import { Football } from '../../football';

@Component({
  selector: 'app-teams',
  imports: [Card],
  templateUrl: './teams.html',
  styleUrl: './teams.css',
})
export class Teams implements OnInit {
  teams: any;
  constructor(private football: Football, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.football.getCallTeams().subscribe((res: any) => {
      this.teams = res.teams;
      this.cdr.detectChanges();
    });
  }
}