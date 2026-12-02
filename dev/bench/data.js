window.BENCHMARK_DATA = {
  "lastUpdate": 1796202707393,
  "repoUrl": "https://github.com/priyamthakar/openpkflow",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "priyamthakar1@gmail.com",
            "name": "Priyam Thakar",
            "username": "priyamthakar"
          },
          "committer": {
            "email": "priyamthakar1@gmail.com",
            "name": "Priyam Thakar",
            "username": "priyamthakar"
          },
          "distinct": true,
          "id": "86ec5b4693d32bf22f9dd2fb051a3a903237579a",
          "message": "chore(deps): scope dependabot pip updates to api/ and bump api pydantic",
          "timestamp": "2026-12-02T14:39:17+05:30",
          "tree_id": "32d012f7fa3037548a36624de7c636b2e0487bf4",
          "url": "https://github.com/priyamthakar/openpkflow/commit/86ec5b4693d32bf22f9dd2fb051a3a903237579a"
        },
        "date": 1796202706316,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmark.py::test_f2_benchmark",
            "value": 374163.58906395483,
            "unit": "iter/sec",
            "range": "stddev: 4.516830746516034e-7",
            "extra": "mean: 2.672627773594166 usec\nrounds: 49752"
          },
          {
            "name": "tests/test_benchmark.py::test_f1_benchmark",
            "value": 392991.2901578422,
            "unit": "iter/sec",
            "range": "stddev: 4.129251902612602e-7",
            "extra": "mean: 2.5445856563344114 usec\nrounds: 89071"
          },
          {
            "name": "tests/test_benchmark.py::test_bootstrap_f2_benchmark",
            "value": 92.18705764782119,
            "unit": "iter/sec",
            "range": "stddev: 0.0000921887239647666",
            "extra": "mean: 10.847509677771288 msec\nrounds: 90"
          },
          {
            "name": "tests/test_benchmark.py::test_fit_models_benchmark",
            "value": 164.74299462302946,
            "unit": "iter/sec",
            "range": "stddev: 0.00021313727457714833",
            "extra": "mean: 6.070060838023699 msec\nrounds: 142"
          },
          {
            "name": "tests/test_benchmark.py::test_auc_linear_benchmark",
            "value": 199253.7552964342,
            "unit": "iter/sec",
            "range": "stddev: 6.108821688221103e-7",
            "extra": "mean: 5.018725988437598 usec\nrounds: 61866"
          },
          {
            "name": "tests/test_benchmark.py::test_auc_linear_up_log_down_benchmark",
            "value": 105782.68515301355,
            "unit": "iter/sec",
            "range": "stddev: 8.577328061199178e-7",
            "extra": "mean: 9.453342941271632 usec\nrounds: 33064"
          },
          {
            "name": "tests/test_benchmark.py::test_lambda_z_benchmark",
            "value": 3426.353561929662,
            "unit": "iter/sec",
            "range": "stddev: 0.00001499794019316614",
            "extra": "mean: 291.8554614768995 usec\nrounds: 1272"
          },
          {
            "name": "tests/test_benchmark.py::test_sparse_nca_benchmark",
            "value": 509.3826935025719,
            "unit": "iter/sec",
            "range": "stddev: 0.00009956453590496535",
            "extra": "mean: 1.963160532847885 msec\nrounds: 411"
          },
          {
            "name": "tests/test_benchmark.py::test_c_1cmt_oral_benchmark",
            "value": 74841.53854394318,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014752700444280894",
            "extra": "mean: 13.361563904954338 usec\nrounds: 26430"
          },
          {
            "name": "tests/test_benchmark.py::test_c_1cmt_iv_bolus_benchmark",
            "value": 92925.2973312143,
            "unit": "iter/sec",
            "range": "stddev: 9.465512670673081e-7",
            "extra": "mean: 10.761332260640424 usec\nrounds: 27349"
          },
          {
            "name": "tests/test_benchmark.py::test_c_2cmt_iv_bolus_benchmark",
            "value": 69692.90817514976,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012200307363366163",
            "extra": "mean: 14.348662241025089 usec\nrounds: 21693"
          },
          {
            "name": "tests/test_benchmark.py::test_simulate_1cmt_oral_repeated_benchmark",
            "value": 10042.42903649517,
            "unit": "iter/sec",
            "range": "stddev: 0.000008003599886823453",
            "extra": "mean: 99.57750225228399 usec\nrounds: 4663"
          },
          {
            "name": "tests/test_benchmark.py::test_simulate_2cmt_iv_repeated_benchmark",
            "value": 11080.483106367561,
            "unit": "iter/sec",
            "range": "stddev: 0.000010681809403808507",
            "extra": "mean: 90.24877258513533 usec\nrounds: 7018"
          },
          {
            "name": "tests/test_benchmark.py::test_wagner_nelson_benchmark",
            "value": 64193.84880587031,
            "unit": "iter/sec",
            "range": "stddev: 0.000001286806764213808",
            "extra": "mean: 15.577816544761426 usec\nrounds: 12608"
          },
          {
            "name": "tests/test_benchmark.py::test_convolution_predict_benchmark",
            "value": 21390.47036256625,
            "unit": "iter/sec",
            "range": "stddev: 0.000002843775102906632",
            "extra": "mean: 46.749790119156046 usec\nrounds: 6113"
          },
          {
            "name": "tests/test_benchmark.py::test_map_pk_oral_benchmark",
            "value": 99.35500604508411,
            "unit": "iter/sec",
            "range": "stddev: 0.0005580244358398863",
            "extra": "mean: 10.064918113398656 msec\nrounds: 97"
          },
          {
            "name": "tests/test_benchmark.py::test_map_pk_iv_benchmark",
            "value": 95.10761931197091,
            "unit": "iter/sec",
            "range": "stddev: 0.0004996937431994094",
            "extra": "mean: 10.514404705261432 msec\nrounds: 95"
          },
          {
            "name": "tests/test_benchmark.py::test_tost_benchmark",
            "value": 16180.975019800804,
            "unit": "iter/sec",
            "range": "stddev: 0.00001883154077119363",
            "extra": "mean: 61.80097298069437 usec\nrounds: 3997"
          }
        ]
      }
    ]
  }
}