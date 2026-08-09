from django.http import JsonResponse


def home(request):
    return JsonResponse({
        "message": "Django Feature Flag Integration is working"
    })


def feature(request, flag_key):

    flags = getattr(request, "feature_flags", [])

    selected_flag = next(
        (
            flag
            for flag in flags
            if flag.get("flag_key") == flag_key
        ),
        None
    )

    if selected_flag is None:
        return JsonResponse({
            "flag_key": flag_key,
            "status": "not_found",
            "message": "Feature flag was not found"
        })

    if selected_flag.get("is_enabled"):
        return JsonResponse({
            "flag_key": selected_flag.get("flag_key"),
            "name": selected_flag.get("name"),
            "status": "enabled",
            "message": f"{selected_flag.get('name')} is enabled"
        })

    return JsonResponse({
        "flag_key": selected_flag.get("flag_key"),
        "name": selected_flag.get("name"),
        "status": "disabled",
        "message": f"{selected_flag.get('name')} is disabled"
    })