@extends('layouts.app')

@section('title', 'Portofolio Raffi')

@section('content')
  <div>
    @include('sections.navbar')
    @include('sections.home')
    @include('sections.about')
    @include('sections.education', ['educations' => $educations])
    @include('sections.skills', ['hardSkills' => $hardSkills, 'softSkills' => $softSkills])
    @include('sections.experience', ['experiences' => $experiences])
    @include('sections.projects', ['projects' => $projects])
    @include('sections.contact')
  </div>
@endsection
