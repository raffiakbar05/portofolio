<section id="experience" class="experience-section">
  <div class="experience-head">
    <h2>Experience</h2>
    <p class="experience-intro">
      Setiap peran dan proyek membentuk keterampilan serta minat saya di dunia desain.
    </p>
  </div>

  <ul class="experience-list">
    @foreach ($experiences as $index => $item)
      @php
        $isOpen = $index === 0;
      @endphp
      <li class="experience-item{{ $isOpen ? ' open' : '' }}">
        <button
          type="button"
          class="experience-row"
          aria-expanded="{{ $isOpen ? 'true' : 'false' }}"
          aria-controls="experience-desc-{{ $item->id }}"
        >
          <span class="experience-period">{{ $item->period }}</span>
          <span class="experience-role">{{ $item->role }}</span>
          <span class="experience-org">{{ $item->org }}</span>
        </button>
        <div id="experience-desc-{{ $item->id }}" class="experience-desc">
          <div class="experience-desc-inner">
            <p>{{ $item->description }}</p>
          </div>
        </div>
      </li>
    @endforeach
  </ul>
</section>
