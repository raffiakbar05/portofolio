<section id="education" class="education-section reveal-section">
  <h2>Pendidikan</h2>
  <div class="education-container">
    @foreach ($educations as $edu)
      <div class="education-item">
        @if ($edu->logo_url)
          <img
            src="{{ asset(ltrim($edu->logo_url, '/')) }}"
            alt="Logo {{ $edu->institution }}"
            class="education-logo"
          />
        @endif
        <div class="education-details">
          <h3>{{ $edu->institution }}</h3>
          <p class="degree">{{ $edu->degree }}</p>
          <p class="year">{{ $edu->period }}</p>
          @if ($edu->description)
            <p class="description">{{ $edu->description }}</p>
          @endif
        </div>
      </div>
    @endforeach
  </div>
</section>
