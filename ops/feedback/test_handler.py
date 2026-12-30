"""Unit tests for the Netlify closed-loop feedback handler."""

from __future__ import annotations

import handler


def test_ignores_non_prefix_or_staging_alarms() -> None:
    assert handler.parse_signal({"alarm_name": "other-alarm", "state": "ALARM"}) is None
    assert handler.parse_signal({"alarm_name": "aidlc-closed-loop-api-staging", "state": "ALARM"}) is None
    assert handler.parse_signal({"alarm_name": "aidlc-closed-loop-api-production", "state": "OK"}) is None


def test_parses_security_and_reliability_signals() -> None:
    sec = handler.parse_signal({
        "alarm_name": "aidlc-closed-loop-auth-refusal-production",
        "state": "ALARM",
        "timestamp": "2026-12-30T18:00:00Z",
        "site_name": "executive-persona-lab",
        "secret_field": "must-not-appear",
    })
    assert sec is not None
    assert sec["kind"] == "security"
    assert sec["severity"] == "high"
    issue = handler.build_issue(sec)
    assert "must-not-appear" not in issue["body"]
    assert "closed-loop-fingerprint:" in issue["body"]
    assert "/aidlc security-patch" in issue["body"]

    rel = handler.parse_signal({
        "alarm_name": "aidlc-closed-loop-p95-latency-production",
        "state": "ALARM",
    })
    assert rel is not None
    assert rel["kind"] == "reliability"
    assert "/aidlc bugfix" in handler.build_issue(rel)["body"]
