import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Football {

  constructor(private http: HttpClient) {}

  getCallTeams() {
    return this.http.get('https://www.thesportsdb.com/api/v1/json/123/search_all_teams.php?l=English_Premier_League');
  }

  getSingleTeam(id: string) {
    return this.http.get(`https://www.thesportsdb.com/api/v1/json/123/lookupteam.php?id=${id}`);
  }
}