// Bookmark Timeline Functionality

// Update and render the bookmark timeline
function updateBookmarkTimeline() {
    // Get all bookmarks with timestamps
    var bookmarksWithTime = [];
    for (var i = 0; i < bookmarks.length; i++) {
        if (bookmarks[i] && bookmarks[i].timestamp) {
            bookmarksWithTime.push({
                index: i,
                timestamp: bookmarks[i].timestamp,
                name: bookmarks[i].name
            });
        }
    }

    // If no bookmarks with timestamps, clear the timeline
    if (bookmarksWithTime.length === 0) {
        clearTimeline();
        return;
    }

    // Sort bookmarks by timestamp
    bookmarksWithTime.sort(function(a, b) {
        return a.timestamp - b.timestamp;
    });

    // Find the time range
    var minTime = bookmarksWithTime[0].timestamp;
    var maxTime = bookmarksWithTime[bookmarksWithTime.length - 1].timestamp;
    var timeRange = maxTime - minTime;

    // If all bookmarks have the same timestamp, set a default range
    if (timeRange === 0) {
        timeRange = 1000; // 1 second
    }

    // Timeline dimensions
    var timelineStart = 50;
    var timelineEnd = 750;
    var timelineWidth = timelineEnd - timelineStart;
    var timelineY = 40;

    // Clear previous markers and ticks
    var ticksGroup = document.getElementById('timelineTicks');
    var markersGroup = document.getElementById('bookmarkMarkers');
    ticksGroup.innerHTML = '';
    markersGroup.innerHTML = '';

    // Draw half-second interval ticks
    var tickInterval = 500; // 500ms = 0.5 seconds
    var numTicks = Math.floor(timeRange / tickInterval) + 1;

    // Limit the number of ticks to avoid overcrowding
    if (numTicks > 50) {
        tickInterval = timeRange / 50;
        numTicks = 50;
    }

    for (var i = 0; i <= numTicks; i++) {
        var tickTime = minTime + (i * tickInterval);
        if (tickTime > maxTime) break;

        var tickX = timelineStart + ((tickTime - minTime) / timeRange) * timelineWidth;

        // Create tick mark
        var tick = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        tick.setAttribute('x1', tickX);
        tick.setAttribute('y1', timelineY - 5);
        tick.setAttribute('x2', tickX);
        tick.setAttribute('y2', timelineY + 5);
        tick.setAttribute('stroke', '#888');
        tick.setAttribute('stroke-width', '1');

        ticksGroup.appendChild(tick);

        // Add time label for major ticks (every 2 seconds)
        if (i % 4 === 0 && tickInterval === 500) {
            var label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            label.setAttribute('x', tickX);
            label.setAttribute('y', timelineY + 25);
            label.setAttribute('text-anchor', 'middle');
            label.setAttribute('font-size', '8');
            label.setAttribute('fill', '#aaa');
            label.textContent = (i * 0.5).toFixed(1) + 's';
            ticksGroup.appendChild(label);
        }
    }

    // Draw bookmark markers
    for (var i = 0; i < bookmarksWithTime.length; i++) {
        var bookmark = bookmarksWithTime[i];
        var markerX = timelineStart + ((bookmark.timestamp - minTime) / timeRange) * timelineWidth;

        // Create bookmark marker circle
        var marker = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        marker.setAttribute('cx', markerX);
        marker.setAttribute('cy', timelineY);
        marker.setAttribute('r', '6');

        // Highlight if this is the last visited bookmark
        if (bookmark.index === lastVisitedBookmark) {
            marker.setAttribute('fill', '#ffa500');
            marker.setAttribute('stroke', '#fff');
            marker.setAttribute('stroke-width', '2');
        } else {
            marker.setAttribute('fill', '#4a90e2');
            marker.setAttribute('stroke', '#fff');
            marker.setAttribute('stroke-width', '1');
        }

        marker.setAttribute('class', 'bookmark-marker');
        marker.setAttribute('data-bookmark-index', bookmark.index);
        marker.style.cursor = 'pointer';

        // Add click handler
        marker.addEventListener('click', function(evt) {
            var index = parseInt(evt.target.getAttribute('data-bookmark-index'));
            loadBookmark(index);
        });

        // Add hover effect
        marker.addEventListener('mouseenter', function(evt) {
            var index = parseInt(evt.target.getAttribute('data-bookmark-index'));
            showBookmarkTooltip(index, evt.target);
        });

        marker.addEventListener('mouseleave', function() {
            hideBookmarkTooltip();
        });

        markersGroup.appendChild(marker);

        // Add bookmark label
        var label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('x', markerX);
        label.setAttribute('y', timelineY - 12);
        label.setAttribute('text-anchor', 'middle');
        label.setAttribute('font-size', '9');
        label.setAttribute('fill', '#fff');
        label.textContent = (bookmark.index + 1);
        label.style.pointerEvents = 'none'; // Don't interfere with marker clicks

        markersGroup.appendChild(label);
    }

    // Update current position indicator
    updateTimelineIndicator();
}

// Update the current position indicator on the timeline
function updateTimelineIndicator() {
    var indicator = document.getElementById('timelineCurrentIndicator');

    if (lastVisitedBookmark === -1 || !bookmarks[lastVisitedBookmark] ||
        !bookmarks[lastVisitedBookmark].timestamp) {
        indicator.setAttribute('class', 'invisible');
        return;
    }

    // Get all bookmarks with timestamps to calculate position
    var bookmarksWithTime = [];
    for (var i = 0; i < bookmarks.length; i++) {
        if (bookmarks[i] && bookmarks[i].timestamp) {
            bookmarksWithTime.push({
                index: i,
                timestamp: bookmarks[i].timestamp
            });
        }
    }

    if (bookmarksWithTime.length === 0) {
        indicator.setAttribute('class', 'invisible');
        return;
    }

    bookmarksWithTime.sort(function(a, b) {
        return a.timestamp - b.timestamp;
    });

    var minTime = bookmarksWithTime[0].timestamp;
    var maxTime = bookmarksWithTime[bookmarksWithTime.length - 1].timestamp;
    var timeRange = maxTime - minTime;

    if (timeRange === 0) {
        timeRange = 1000;
    }

    var currentTimestamp = bookmarks[lastVisitedBookmark].timestamp;
    var timelineStart = 50;
    var timelineWidth = 700;

    var indicatorX = timelineStart + ((currentTimestamp - minTime) / timeRange) * timelineWidth;

    indicator.setAttribute('x1', indicatorX);
    indicator.setAttribute('x2', indicatorX);
    indicator.setAttribute('class', '');
}

// Clear the timeline
function clearTimeline() {
    var ticksGroup = document.getElementById('timelineTicks');
    var markersGroup = document.getElementById('bookmarkMarkers');
    var indicator = document.getElementById('timelineCurrentIndicator');

    if (ticksGroup) ticksGroup.innerHTML = '';
    if (markersGroup) markersGroup.innerHTML = '';
    if (indicator) indicator.setAttribute('class', 'invisible');
}

// Show tooltip with bookmark information
function showBookmarkTooltip(index, element) {
    var bookmark = bookmarks[index];
    if (!bookmark) return;

    var info = document.getElementById('timelineInfo');
    var name = bookmark.name || ('Bookmark ' + (index + 1));
    var date = new Date(bookmark.timestamp);
    var timeStr = date.toLocaleTimeString();

    info.textContent = name + ' - ' + timeStr;
}

// Hide bookmark tooltip
function hideBookmarkTooltip() {
    var info = document.getElementById('timelineInfo');
    info.textContent = 'Click on a bookmark to load it';
}
